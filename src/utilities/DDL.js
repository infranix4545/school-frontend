import { Checkbox, Tooltip } from 'components/ui'
import React from 'react'

const DDL = ({ hide_all_flag, label_class, checkall, className, prefix, disabled, title, options, selected_arr, select_item, remove_item, width_class, status, defaultTitle, title_maxLength }) => {

  return (
    <div
      className={className + ' relative'}
      onMouseOut={() => {
        document.getElementById("myDDL" + prefix).style.display = 'none'
      }}
      onMouseOver={() => {
        document.getElementById("myDDL" + prefix).style.display = !disabled && 'block'
      }}
    >
      <div id={"myButton" + prefix}
        className={" w-full " + (disabled ? "bg-gray-100 " : "bg-white ")
          + (label_class || '') + (!(label_class?.includes('rounded')) && ' rounded-md ')
          + "  border py-[7px] px-2 cursor-pointer"
        }
        disabled={disabled}
      >
        {
          ((selected_arr.length > 0) && (title.length > title_maxLength)) &&
          <Tooltip title={title}>
            {title.slice(0, title_maxLength) + "..more"}
          </Tooltip>
        }
        {
          ((selected_arr.length > 0) && (title.length <= title_maxLength)) &&
          title
        }
        {
          !(selected_arr.length > 0) &&
          defaultTitle
        }
      </div>

      <div style={{
        display: "none",
        maxHeight: "300px",
        position: "absolute",
        top: "37px",
        width: "100%",
        zIndex: 50,
        overflowY: "auto",
        overflowX: "hidden"
      }}
        id={"myDDL" + prefix}
        className="bg-white border rounded p-2"
      >

        <div className={`w-full ${!hide_all_flag && 'border-t'}  pt-1`} id={"myCheckBox" + prefix + '0019860'}>
          {!hide_all_flag && <Checkbox id={"myCheckBox" + prefix + '0019860' + 'checkbox'} className="w-full" onClick={() => {
            // if (selected_arr.includes(el.value)) {
            //   remove_item(el, status);
            // }
            // else {
            //   select_item(el, status)
            // }
            if (selected_arr.length == options.length) {
              checkall([], []);
            }
            else {
              checkall(options.map((li) => { return li.value }), options.map((li) => { return li.label }));
            }
          }}
            checked={(selected_arr.length > 0) && (selected_arr.length == options.length)}>
            <span id={"myCheckBox" + prefix + '0019860' + 'span'} className='w-full'>{'All'}</span></Checkbox>}
        </div>
        {
          options && options.length > 0 &&
          options.map((el, index) => {
            return (
              <div className="w-full border-t pt-1" id={"myCheckBox" + prefix + index}>
                <Checkbox id={"myCheckBox" + prefix + index + 'checkbox'} className="w-full" onClick={() => {
                  if (selected_arr.includes(el.value)) {
                    remove_item(el, status);
                  }
                  else {
                    select_item(el, status)
                  }
                }} checked={selected_arr.includes(el.value)}>
                  <span id={"myCheckBox" + prefix + index + 'span'} className='w-full'>{el.label}</span></Checkbox>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default DDL