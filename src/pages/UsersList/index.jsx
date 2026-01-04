import api from "../../services/api";
import Trash from "../../assets/trash.svg";
import Button from "../../components/Button";
import TopBackground from "../../components/TopBackground";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  ContainerUsers,
  CardUsers,
  Title,
  TrashIcon,
  AvatarUser,
} from "./styles";

function UsersList() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  useEffect(() => {
    async function getUsers() {
      const { data } = await api.get("/usuarios");
      setUsers(data);
    }
    getUsers();
  }, []);
  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`);
    const updatedUsers = users.filter(user => user.id !== id);
    setUsers(updatedUsers);
  };
  
  return (
    <Container>
      <TopBackground />
      <Title>Lista de Usuários</Title>
      <ContainerUsers>
        {users.map((user) => (
          <CardUsers key={user.id}>
            <AvatarUser
              src={`https://avatar.iran.liara.run/public/boy?username=[${user.name}]`}
            />
            <div>
              <h3>{user.name}</h3>
              <p>Idade: {user.age}</p>
              <p>{user.email}</p>
            </div>
            <TrashIcon src={Trash} alt="Icone-Lixo" onClick={() => deleteUsers(user.id)}/>
          </CardUsers>
        ))}
      </ContainerUsers>
      <Button type="button" onClick={() => navigate("/")}>
        Voltar
      </Button>
    </Container>
  );
}

export default UsersList;
