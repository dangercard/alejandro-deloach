// import { MultiSelect } from "react-multi-select-component";
import useToggle from "../hooks/useToggle";
import Icon from "./Icon";
import useFilter from "../hooks/useFilter";
import Filter from "./Filter";
import { useEffect } from "react";

const SelectInput = ({
  label,
  id,
  value,
  onChange,
  style,
  options,
  disabled,
  placeholder = "Select...",
  hidden,
  //   required,
  blankOption,
  errorMessage,
  //   searchable,
  multiple,
  multipleClassName,
  allItemsSelectedMessage,
  noOptionsMessage,
  filterPlaceholder,
  filterFields = [],
}) => {
  const { filter, updateFilter, filteredData } = useFilter(options, [
    "text",
    "label",
    "value",
    ...filterFields,
  ]);

  const { visible, toggle } = useToggle();
  // Auto focus dropdown filter on toggle open.
  useEffect(() => {
    const input = document.querySelector(
      '.select-dropdown input[type="search"]',
    );
    if (visible && input) {
      input.focus();
    }
  }, [visible]);

  return (
    <div className="col-bottom">
      {label && (
        <label hidden={hidden} htmlFor={id}>
          {label}
        </label>
      )}

      <>
        <div
          className="searchable-select"
          style={{ padding: "0px", margin: "0px", ...style }}
          id={id}
        >
          <div
            className={disabled ? "select-header disabled" : "select-header"}
            style={{ cursor: disabled ? "not-allowed" : "pointer" }}
            // disabled={disabled}
            onClick={() => {
              if (!disabled) {
                toggle();
              }
            }}
          >
            <div
              //   className="flex-grid"
              style={{
                padding: "0px",
                margin: "0px",
                display: "inline-flex",
                justifyContent: "space-between",
                alignItems: "center",
                color:
                  value !== undefined
                    ? options.findIndex((o) => o.value === value) < 0
                      ? "var(--text)"
                      : "var(--text-h)"
                    : "var(--text)",
              }}
            >
              {value !== undefined
                ? options.findIndex((o) => o.value === value) < 0
                  ? placeholder
                  : options.find((o) => o.value === value)?.text
                : placeholder}
              <div
                style={{
                  padding: "0px",
                  margin: "0px",
                  display: "inline-flex",
                  flexDirection: "row",
                  justifyContent: "flex-end",
                }}
              >
                {blankOption !== undefined &&
                value !== blankOption &&
                !disabled ? (
                  <Icon
                    icon="close"
                    bubble={false}
                    onClick={() => {
                      onChange({ target: { id, value: blankOption } });
                    }}
                  />
                ) : null}
                <Icon icon="keyboard_arrow_down" bubble={true} />
              </div>
            </div>
          </div>
          {visible ? (
            <div
              className="select-dropdown"
              id={`${id}-dropdown`}
              // style={
              //   window.innerHeight -
              //     document
              //       .getElementById(`${id}-dropdown`)
              //       ?.getBoundingClientRect().bottom <
              //   300
              //     ? { top: "auto", bottom: "38px" } // Open upwards
              //     : {} // Add nothing, open downwards as usual.
              // }
              onMouseLeave={() => {
                // Close dropdown on mouse exit:
                if (visible) {
                  toggle();
                }
              }}
            >
              {/* Filter  */}
              <Filter
                placeholder={filterPlaceholder}
                keyword={filter}
                setKeyword={updateFilter}
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1px solid #ccc",
                  borderRadius: "0px",
                }}
              />
              {/* Options */}
              <div className="options-list">
                {blankOption !== undefined && (
                  <div
                    className={`option ${
                      value === blankOption ? "selected" : ""
                    }`}
                    key={""}
                    value={blankOption}
                    onClick={() => {
                      onChange({ target: { id, value: blankOption } });
                      // onChange(undefined, id, option.value);
                      toggle();
                    }}
                  >
                    {placeholder}
                  </div>
                )}
                {/* {options.length &&
                value !== blankOption &&
                options.findIndex(
                  (o) => o.value.toString() === value.toString()
                ) === -1 ? (
                  <div className={`option ${
                        value === option.value ? "selected" : ""
                      }`} value={value} key={-1}>
                    -- REMOVED --
                  </div>
                ) : null} */}
                {filteredData.map((option) => {
                  return (
                    <div
                      key={option.value}
                      className={`option ${
                        value === option.value ? "selected" : ""
                      }`}
                      onClick={() => {
                        onChange({ target: { id, value: option.value } });
                        // onChange(undefined, id, option.value);
                        toggle();
                      }}
                    >
                      {option?.text}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <></>
          )}
          {/* 
            {blankOption !== undefined && (
              <option key={0} value={blankOption}>
                {placeholder}
              </option>
            )}
            {options.length &&
            value !== blankOption &&
            options.findIndex(
              (o) => o.value.toString() === value.toString()
            ) === -1 ? (
              <option value={value} key={-1}>
                -- REMOVED --
              </option>
            ) : null}

            */}
        </div>
        {errorMessage ? (
          <span className="error" style={{ position: "relative" }}>
            {errorMessage}
          </span>
        ) : null}
      </>
    </div>
  );
};

export default SelectInput;
