import { useSelector, useDispatch } from "react-redux";
import { setUser, initialState } from "store/auth/userSlice";
import { apiSignIn, apiSignOut, apiSignUp } from "services/AuthService";
import {
  onSignInSuccess,
  onSignOutSuccess,
  setschoolprofile,
} from "store/auth/sessionSlice";
import appConfig from "configs/app.config";
import {
  REDIRECT_URL_KEY,
  SCHOOL_DATA_ENCRYPTION_KEY,
} from "constants/app.constant";
import { useNavigate } from "react-router-dom";
import useQuery from "./useQuery";
import {
  get_desgination_prefix_api,
  school_logut,
} from "services/SchoolService";
import { encryptData } from "utilities/Store_data";
import axios from "axios";
import { setOptions, setsession_start } from "store/base/session_years";
import { BASE_URL } from "constants/api.constant";
import CryptoJS from "crypto-js";
import { setClasses } from "store/base/classSlice";

function useAuth() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const query = useQuery();
  const secretKey = "schoolmantra"; // Keep this key secure

  const { token, signedIn } = useSelector((state) => state.auth.session);
  const getSchoolDetails = async (data) => {
    try {
      const response = await axios.post(
        BASE_URL + "get-school-details",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response;
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      return null;
    }
  };
  function findOngoingSession(sessions) {
    if (!Array.isArray(sessions) || sessions.length === 0) return null;

    const currentMonth = new Date().getMonth() + 1; // JavaScript month is 0-indexed
    const currentYear = new Date().getFullYear();

    // Sort sessions by session_year (ascending order like "2023-24", "2024-25")
    const sortedSessions = sessions.sort((a, b) => {
      const [aStart] = a.session_year.split('-').map(Number);
      const [bStart] = b.session_year.split('-').map(Number);
      return aStart - bStart;
    });

    for (let i = 0; i < sortedSessions.length; i++) {
      const session = sortedSessions[i];
      const from = parseInt(session.session_from);
      const to = parseInt(session.session_to);
      const [startYear, endYear] = session.session_year.split('-').map(Number);

      const inSameYear = from <= to;
      const matchesCurrent =
        (inSameYear && currentMonth >= from && currentMonth <= to) ||
        (!inSameYear &&
          ((currentMonth >= from && currentYear === startYear) ||
            (currentMonth <= to && currentYear === endYear)));

      if (matchesCurrent) {
        return session;
      }

      // Handle transition case: current month > session_to and not in current session
      const isLastMonthPassed = !inSameYear && currentMonth > to && currentYear === endYear;
      if (isLastMonthPassed) {
        return sortedSessions[i + 1] || session; // Use next session or fallback to current
      }
    }

    // If none matched, return the last session as fallback
    return sortedSessions[sortedSessions.length - 1];
  }
  const signIn = async (values) => {
    try {
      // console.log({ values });
      const resp = await apiSignIn(values);
      // console.log(resp);
      if (resp.data && resp.data.status == 1) {
        const bytes = CryptoJS.AES.decrypt(resp.data.session_data, secretKey);
        const decryptedText = bytes.toString(CryptoJS.enc.Utf8);

        const { token, name, db_name, id, authority } = JSON.parse(decryptedText);
        // console.log(resp?.data?.session_data);

        const { session_years, shift_data, user_menu, login_session_id } = resp.data;
        const getCurrentSessionYear = () => {
          const today = new Date();
          const currentYear = today.getFullYear();
          const currentMonth = today.getMonth() + 1; // January is 0

          if (currentMonth >= 4) {
            // April to December
            return `${currentYear}-${(currentYear + 1).toString().slice(-2)}`;
          } else {
            // January to March
            return `${currentYear - 1}-${currentYear.toString().slice(-2)}`;
          }
        };


        const currentSession = getCurrentSessionYear();

        const ongoingSession = findOngoingSession(session_years);
        // const ongoingSession = 
        //         session_years?.find((s) => s?.session_year === currentSession) ||
        //         session_years?.[0];

        // console.log('currentSession', currentSession);
        // console.log('session_years', session_years);
        // console.log('ongoingSession', ongoingSession);


        dispatch(onSignInSuccess(token));
        localStorage.setItem("user_menus", JSON.stringify(user_menu?.result))
        const expirationTime = Date.now() + 30 * 60 * 1000;
        // const expirationTime = Date.now() + 2 * 60 * 60 * 1000;
        // const expirationTime = Date.now() + 10 * 1000; // 10 seconds

        const user_data = encryptData(
          SCHOOL_DATA_ENCRYPTION_KEY,
          JSON.stringify({
            avatar: "",
            userName: name,
            authority: authority,
            email: values.email,
            expirationTime: expirationTime,
            db_name: db_name,
            id: id,
            session_year: db_name != "admin" && ongoingSession?.session_year,
            login_session_id: login_session_id
          })
        );

        dispatch(setUser(user_data));
        dispatch(setsession_start(shift_data[0]));
        if (db_name != "admin") {
          const param = {
            m_id: id,
            contact: true,
            session_data: {
              session_year: ongoingSession?.session_year,
              db_name: db_name,
            },
          };
          get_desgination_prefix_api({ db_name: db_name, session_year: ongoingSession?.session_year })
            .then((res) => {
              const raw_data = {
                dg: {},
                px: res?.data?.school_prefixes,
                fs: res?.data?.fee_settingsResult,
                hd: {}
              };
              dispatch(
                setClasses(
                  res.data.classesWithSections?.map((li) => {
                    return {
                      ...li,
                      class: li.class_name,
                    };
                  })
                )
              );

              const updated_store_data = CryptoJS.AES.encrypt(
                JSON.stringify(raw_data),
                SCHOOL_DATA_ENCRYPTION_KEY
              ).toString();
              localStorage.setItem("keys", updated_store_data);
              getSchoolDetails(param)
                .then((res) => {
                  const schoolData = res?.data?.result?.[0];
                  const contact_info = res?.data?.contacts;
                  const existingData = localStorage.getItem("keys");
                  let dummy_data = {};
                  if (existingData) {
                    try {
                      const decryptedData = CryptoJS.AES.decrypt(
                        existingData,
                        SCHOOL_DATA_ENCRYPTION_KEY
                      ).toString(CryptoJS.enc.Utf8);
                      if (decryptedData) {
                        dummy_data = JSON.parse(decryptedData);
                      }
                    } catch (error) {
                      console.error("Decryption or Parsing Error:", error);
                      dummy_data = {};
                    }
                  }
                  const store_data = {
                    ...dummy_data,
                    sd: schoolData,
                    sc: contact_info,
                  };
                  dispatch(setschoolprofile(store_data));
                  const updated_store_data = CryptoJS.AES.encrypt(
                    JSON.stringify(store_data),
                    SCHOOL_DATA_ENCRYPTION_KEY
                  ).toString();
                  localStorage.setItem("keys", updated_store_data);
                })
                .catch((err) => {
                  console.error(err);
                });
            })
            .catch((err) => {
              console.error(err);
            });

          dispatch(
            setOptions(
              session_years.map((el) => {
                return {
                  label: el.session_year,
                  value: el.session_year,
                };
              })
            )
          );
        }

        localStorage.setItem("timeout_dur", expirationTime);
        // const redirectUrl = db_name != 'admin' ? appConfig.authenticatedEntryPath : appConfig.authenticatedAdminEntryPath;
        // console.log({ redirectUrl });
        // navigate(redirectUrl);
        return {
          status: "success",
          message: "",
          db_name,
          session_year: db_name != "admin" && ongoingSession?.session_year,
        };
      } else {
        return {
          status: "failed",
          message: "Invalid Credentials",
        };
      }
      // }
    } catch (errors) {
      return {
        status: "failed",
        message: "Invalid Credentials",
      };
    }
  };

  const signUp = async (values) => {
    try {
      const resp = await apiSignUp(values);
      if (resp.data) {
        const { token } = resp.data;
        dispatch(onSignInSuccess(token));
        if (resp.data.user) {
          dispatch(
            setUser(
              resp.data.user || {
                avatar: "",
                userName: "Anonymous",
                authority: ["USER"],
                email: "",
              }
            )
          );
        }
        const redirectUrl = query.get(REDIRECT_URL_KEY);
        navigate(redirectUrl ? redirectUrl : appConfig.authenticatedEntryPath);
        return {
          status: "success",
          message: "",
        };
      }
    } catch (errors) {
      return {
        status: "failed",
        message: errors?.response?.data?.message || errors.toString(),
      };
    }
  };

  // const handleSignOut = (db_name) => {
  //   dispatch(onSignOutSuccess());
  //   dispatch(setUser(initialState));
  //   navigate(
  //     db_name === "admin" ? "admin-sign-in" : appConfig.unAuthenticatedEntryPath
  //   );
  //   localStorage.clear();
  // };

  const handleSignOut = (db_name) => {
    dispatch(onSignOutSuccess());
    dispatch(setUser(initialState));
    navigate(
      db_name === "admin" ? "admin-sign-in" : appConfig.unAuthenticatedEntryPath
    );

    // Clear session everywhere
    localStorage.clear();

    // 🔥 Notify other tabs
    localStorage.setItem("logout", Date.now());
  };


  // const signOut = async (db_name, login_session_id) => {


  //   if (db_name == '') return
  //   try {

  //     const result = await school_logut({ login_id: login_session_id });
  //     console.log("result", result);

  //     if (result?.data?.status === 1) {
  //       handleSignOut(db_name);
  //     }
  //   } catch (error) {
  //     if (error?.response?.status === 404) {
  //       console.warn("Logout API returned 404, proceeding with local logout.");
  //     } else {
  //       console.error("Unexpected error during logout:", error);
  //     }
  //   }
  // };


  const signOut = async (db_name, login_session_id) => {
    // 🔥 If both empty → force local logout
    if (!db_name && !login_session_id) {
      handleSignOut(""); // or "" if you want generic
      return;
    }

    try {
      // Try API logout
      const result = await school_logut({ login_id: login_session_id });
      console.log("Logout API result:", result);

      if (result?.data?.status == 1) {
        // ✅ API confirmed logout
        handleSignOut(db_name);
      } else {
        console.warn("Logout API failed, forcing local logout.");
        handleSignOut(db_name);
      }
    } catch (error) {
      if (error?.response?.status === 404) {
        console.warn("Logout API returned 404, proceeding with local logout.");
      } else {
        console.error("Unexpected error during logout:", error);
      }
      // ⚠️ Always force local logout on error
      handleSignOut(db_name);
    }
  };

  return {
    authenticated: token && signedIn,
    signIn,
    signUp,
    signOut,
  };
}

export default useAuth;
