import { ReactNode } from "react";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  children?: ReactNode;
}

export const Textarea = ({
  ...props
}: TextareaProps) => {
  return <textarea {...props} />;
};