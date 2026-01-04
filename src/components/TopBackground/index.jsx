import { TopBackground } from "./styles";
import UsersImage from "../../assets/users.png";

function Background() {
  return (
    <TopBackground>
      <img src={UsersImage} alt="Logo de Cadastro de Usuários" />
    </TopBackground>
  );
}

export default Background;
