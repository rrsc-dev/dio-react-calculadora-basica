import { Container, Content, Row, Column } from "./styles";
import Input from './components/Input';
import Button from './components/Button';

const App = () => {
  return (
    <Container className="App">
      <Content>
        
        <Input />

        <Row>
          <Button label="1"/>
          <Button label="1"/>
          <Button label="1"/>
          <Button label="1"/>
        </Row>
        <Row>
          <Button label="1" />
          <Button label="1" />
          <Button label="1" />
          <Button label="1" />
        </Row>
        <Row>
          <Button label="1" />
          <Button label="1" />
          <Button label="1" />
          <Button label="1" />
        </Row>
        
      </Content>
    </Container>
  );
}

export default App;
