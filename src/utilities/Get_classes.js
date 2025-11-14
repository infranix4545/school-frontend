const { get_classes } = require("services/SchoolService");

export const Get_classes = (db_name, func) => {
    get_classes({
        db_name_1: db_name
    }).then((res) => {
        func(res.data.map((li) => {
            return {
                ...li,
                class: li.class_name
            }
        }));
        // dispatch(setClasses())
    }).catch((err) => {
        console.log(err);
    });
}