import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";

import {
  Container,
  Form,
  Title,
  ContainerInputs,
  Input,
  InputLabel,
} from "./styles";

function Home() {
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();
  const navigate = useNavigate();

  async function registerNewUsers() {
    //console.log(inputName.current.value, inputAge.current.value, inputEmail.current.value)
    const data = await api.post("/usuarios", {
      name: inputName.current.value,
      age: parseInt(inputAge.current.value),
      email: inputEmail.current.value,
    });
    console.log(data);
    navigate("/lista-de-usuarios");
  }

  return (
    <Container>
      <TopBackground />
      <Form>
        <Title>Cadastro de Usuários</Title>
        <ContainerInputs>
          <div>
            <InputLabel>
              Nome<span> *</span>
            </InputLabel>
            <Input type="text" placeholder="Nome do Usuário" ref={inputName} />
          </div>
          <div>
            <InputLabel>
              Idade<span> *</span>
            </InputLabel>
            <Input
              type="number"
              placeholder="Idade do Usuário"
              ref={inputAge}
            />
          </div>
        </ContainerInputs>
        <div style={{ width: "100%" }}>
          <InputLabel>
            Email<span> *</span>
          </InputLabel>
          <Input type="email" placeholder="Email do Usuário" ref={inputEmail} />
        </div>
        <Button type="button" onClick={registerNewUsers} theme="primary">
          Cadastrar Usuários
        </Button>
      </Form>
      <Button type="button" onClick={() => navigate("/lista-de-usuarios")}>
        Lista de Usuários
      </Button>
    </Container>
  );
}

export default Home;
