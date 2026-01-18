import { TopBackground } from "./styles"
import UsersImage from '../../assets/users.png'




function BackgroundGradient(){

    return(
        <TopBackground>
            <img src={UsersImage} alt="users" />
        </TopBackground>
    )
}

export default BackgroundGradient