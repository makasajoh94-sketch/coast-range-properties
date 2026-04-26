export const Card = ({ children }) => <div style={{border:'1px solid #ccc', margin:10, padding:10}}>{children}</div>;
export const CardContent = ({ children }) => <div>{children}</div>;
export const Button = ({ children, ...props }) => <button {...props} style={{margin:5}}>{children}</button>;
export const Input = (props) => <input {...props} style={{display:'block', margin:5, padding:5}} />;
