import { AnimatePresence, motion } from "motion/react";
import { ChangeEventHandler, Dispatch, RefObject, SetStateAction } from "react";
import { CiCircleInfo } from "react-icons/ci";

type CommonInputProps = {
  name: string;
  placeholder: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement> | undefined;
  htmlFor: string;
  id: string;
  lable: string;
  type: string;
  required?: boolean;
  className?: string;
  ref?: RefObject<HTMLInputElement | null>;
  showMessage?: boolean;
  setFocus?: Dispatch<SetStateAction<boolean>>;
  errorMessage?: string;
};
const CommonInput: React.FC<CommonInputProps> = ({
  name,
  placeholder,
  value,
  onChange,
  type,
  className,
  htmlFor,
  id,
  lable,
  required,
  ref,
  showMessage,
  setFocus,
  errorMessage,
  ...rest
}) => {
  return (
    <div className="flex flex-col gap-2 overflow-hidden">
      <label className="text-white/70" htmlFor={htmlFor}>
        {lable}
      </label>
      <input
        id={id}
        ref={ref}
        name={name}
        placeholder={placeholder || "Enter a value"}
        value={value}
        type={type || "text"}
        onChange={onChange}
        required={required}
        autoComplete="off"
        onFocus={setFocus ? () => setFocus(true) : () => {}}
        onBlur={setFocus ? () => setFocus(false) : () => {}}
        {...rest}
        className={`rounded-md border border-white/5 px-4 py-2 outline-none ${className}`}
      />
      <AnimatePresence>
        {showMessage && (
          <motion.p
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            exit={{ x: -20, opacity: 0 }}
            className="flex items-center gap-1 overflow-hidden text-xs"
          >
            <CiCircleInfo />
            Password length should be minimum 6 characters
          </motion.p>
        )}
      </AnimatePresence>
      {errorMessage && (
        <AnimatePresence>
          <motion.p
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            exit={{ x: -20, opacity: 0 }}
            className="text-xs text-red-400"
          >
            {errorMessage}
          </motion.p>
        </AnimatePresence>
      )}
    </div>
  );
};

export default CommonInput;
