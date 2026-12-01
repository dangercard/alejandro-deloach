import Tooltip from "./Tooltip";
// import Icon from "./Icon";
import useToggle from "../exampleHooks/useToggle";
import ConditionalWrapper from "./ConditionalWrapper";
// import SelectInput from "./SelectInput";

type InputProps = {
label:string;
  labelIcon:string;
  title:string;
  value:string ;
  placeholder:string;
  noOptionsMessage:string ;
  allItemsSelectedMessage:string ;
  id:string;
  name:string;
  type:string;
  style:React.CSSProperties;
  blankOption:string;
  options:{
    text: string;
    value: string;
  }[];
  searchable:boolean ;
  checked:boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled:boolean ;
  step:string ;
  hidden:boolean;
  multiple:boolean ;
  multipleClassName:string ;
  errorMessage:string ;
  validMessage:string ;
  min:number;
  max:number;
  minLength:number;
  maxLength:number;
  pattern:string;
  required:boolean;
  tooltip:string;
  tooltipDirection:"top"|"bottom";
 
  labelOnClick:() => void;
}

const Input = ({
  label,
  labelIcon,
  title,
  value = "",
  placeholder,
  noOptionsMessage = "No Options",
  allItemsSelectedMessage = "All items are selected.",
  id,
  name,
  type = "text",
  style,
  blankOption,
  options = [],
  searchable = false,
  checked,
  onChange,
  disabled = false,
  step = "",
  hidden = false,
  multiple = false,
  multipleClassName = "multi-select",
  errorMessage = "",
  validMessage = "",
  min,
  max,
  minLength,
  maxLength,
  pattern,
  required,
  tooltip,
  tooltipDirection,
  labelOnClick,
//   selectFilterFields,
}:InputProps) => {
  const { visible: textareaVisible, toggle: textareaToggle } = useToggle();
  switch (type) {
    // case "select":
    //   return (
    //     <SelectInput
    //       label={label}
    //       style={style}
    //       id={id}
    //       value={value}
    //       onChange={onChange}
    //       options={options}
    //       disabled={disabled}
    //       placeholder={placeholder}
    //       hidden={hidden}
    //       required={required}
    //       blankOption={blankOption}
    //       errorMessage={errorMessage}
    //       searchable={searchable}
    //       multiple={multiple}
    //       multipleClassName={multipleClassName}
    //       allItemsSelectedMessage={allItemsSelectedMessage}
    //       noOptionsMessage={noOptionsMessage}
    //       filterFields={selectFilterFields}
    //     />
    //   );

    case "textarea":
      const textArea = document.querySelector(`#${id}`); // Textarea selector
      let height;
      if (textArea && textArea.scrollHeight > textArea.clientHeight) {
        height = textArea.scrollHeight + "px";
      }
      return (
        <div style={{ ...style }}>
          {label?.length ? (
            <div
              style={{
                margin: "0px",
                padding: "0px",
                display: "inline",
              }}
            >
              <label
                hidden={hidden}
                htmlFor={id}
                style={
                  style?.hasOwnProperty("color") ? { color: style.color } : {}
                }
              >
                {label}
                {id !== undefined ? (
                  <span
                    onClick={textareaToggle}
                    style={{
                      marginLeft: "3px",
                      fontWeight: "normal",
                      fontSize: "13px",
                    }}
                  >
                    {textareaVisible ? "show less" : "show all"}
                  </span>
                ) : null}
              </label>
            </div>
          ) : null}
          <textarea
            className={validMessage ? "input-valid" : ""}
            id={id}
            value={value}
            disabled={disabled}
            placeholder={placeholder}
            style={{
              margin: "0px",
              width: "100%",
              fontSize: "13px",
              overflow: "hidden",
              height: textareaVisible ? height : "", // Sets initial height (caluculated for note) and updates height on growth.
              resize: "none",
              whiteSpace: "pre-wrap",
            }}
            onChange={onChange}
            // For auto-shrinking:
            onKeyUp={() => {
              if (textArea && textareaVisible) {
                textArea.style.height = "1px"; // Prevent height from growing when deleting lines.
                textArea.style.height = textArea.scrollHeight + "px";
              }
            }}
          />
          {errorMessage ? <span className="error">{errorMessage}</span> : null}
          {validMessage ? <span className="valid">{validMessage}</span> : null}
        </div>
      );

    case "checkbox":
      return (
       
          <div className="row-center">
            <div className="checkbox-wrapper">
              <label
                hidden={hidden}
                className="checkbox-label"
                style={{ ...style }}
                disabled={true}
              >
                <input
                  className={`checkbox-input${validMessage ? " input-valid" : ""}`}
                  disabled={disabled}
                  onChange={onChange}
                  placeholder={placeholder}
                  id={id}
                  type={type}
                  checked={checked}
                  hidden={hidden}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                />
                <span
                  className="label-body"
                  disabled={true}
                  onClick={labelOnClick}
                >
                  {label}
                </span>
              </label>
            </div>
            
          </div>
      );

    case "radio":
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <label hidden={hidden} htmlFor={id}>
            <input
              className={validMessage ? "input-valid" : ""}
              disabled={disabled}
              onChange={onChange}
              placeholder={placeholder}
              value={value}
              id={id}
              name={name}
              type={type}
              checked={checked}
              hidden={hidden}
            />
            <span className="label-body">{label}</span>
          </label>
        </div>
      );

    case "number":
      return (
        <Tooltip
          style={{ ...style }}
          content={tooltip}
          direction={tooltipDirection}
        >
          {label && (
            <label hidden={hidden} htmlFor={id}>
              {label}
            </label>
          )}
          
            <input
              className={validMessage ? "input-valid" : ""}
              step={step}
              disabled={disabled}
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              id={id}
              type={type}
              hidden={hidden}
              min={min}
              max={max}
              pattern={pattern}
              required={required}
              onClick={(e) => {
                e.stopPropagation();
              }}
            />
           

          {errorMessage ? <span className="error">{errorMessage}</span> : null}
          {validMessage ? <span className="valid">{validMessage}</span> : null}
        </Tooltip>
      );

    case "time":
      return (
        <Tooltip
          style={{ ...style }}
          content={tooltip}
          direction={tooltipDirection}
        >
          {label && (
            <label hidden={hidden} htmlFor={id}>
              {label}
            </label>
          )}
          <input
            className={validMessage ? "input-valid" : ""}
            step={step}
            disabled={disabled}
            value={value}
            onChange={onChange}
            id={id}
            type={type}
            hidden={hidden}
            pattern={pattern}
            required={required}
          />
          {errorMessage ? <span className="error">{errorMessage}</span> : null}
          {validMessage ? <span className="valid">{validMessage}</span> : null}
        </Tooltip>
      );

    case "file":
      return (
        <>
          {/* {label && (
          <label hidden={hidden} htmlFor={id}>
            {label}
          </label>
        )} */}
          <input
            className={validMessage ? "input-valid" : ""}
            disabled={disabled}
            title={title}
            // value={value}
            onChange={onChange}
            id={id}
            type={type}
            hidden={hidden}
            required={required}
          />
          {errorMessage ? <span className="error">{errorMessage}</span> : null}
          {validMessage ? <span className="valid">{validMessage}</span> : null}
        </>
      );

    default:
      return (
        <Tooltip
          style={{ ...style }}
          content={tooltip}
          direction={tooltipDirection}
        >
          {label ? (
            <div className="row-start">
              <label
                hidden={hidden}
                htmlFor={id}
                style={{ marginRight: "2px", marginBottom: "0px" }}
              >
                {label}
              </label>
              {/* {labelIcon ? (
                <div className="col-top">
                  <Icon
                    icon={labelIcon}
                    inline={true}
                    onClick={() => window.open("https://jmespath.org/")}
                    color={"var(--accent)"}
                    fontSize="13px"
                  />
                </div>
              ) : null} */}
            </div>
          ) : null}
          {/* If save icon defined, adds save control next to input (table header inputs): */}
        
            <input
              className={validMessage ? "input-valid" : ""}
              style={{ cursor: disabled ? "not-allowed" : "auto" }}
              disabled={disabled}
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              id={id}
              type={type}
              min={min}
              max={max}
              hidden={hidden}
              minLength={minLength}
              maxLength={maxLength}
              pattern={pattern}
              required={required}
              onClick={(e) => {
                e.stopPropagation();
              }}
            />
            
          {errorMessage ? <span className="error">{errorMessage}</span> : null}
          {validMessage ? <span className="valid">{validMessage}</span> : null}
        </Tooltip>
      );
  }
};

export default Input;
