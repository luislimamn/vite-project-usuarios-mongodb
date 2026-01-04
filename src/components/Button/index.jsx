import { Button } from "./styles";
import PropTypes from "prop-types";

function InoovaButton({ children, theme, ...props }) {
  return (
    <Button {...props} theme={theme}>
      {children}
    </Button>
  );
}
InoovaButton.prototype = {
  children: PropTypes.node.isRequired,
  theme: PropTypes.string,
};

export default InoovaButton;
