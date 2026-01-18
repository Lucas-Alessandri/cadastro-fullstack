import PropTypes from "prop-types"
import { Button } from "./styles"


function DefaultButton({ children, theme,  ...props }){

    return(
        <Button type={props.type} onClick={props.onClick} theme={theme}>{children}</Button>
    )
}
DefaultButton.propTypes = {
    children: PropTypes.node.isRequired,
    theme: PropTypes.string
}

export default DefaultButton