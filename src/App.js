import { Container, Content } from "./styles";
import Input from './components/Input';
import Button from './components/Button';

const App = () => {
  return (
    <Container className="App">
      <Content>
        Olá
        <Input />
      </Content>
    </Container>
  );
}

export default App;
