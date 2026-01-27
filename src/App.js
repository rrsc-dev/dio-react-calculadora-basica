import { Container, Content, Row, Column } from "./styles";
import Input from './components/Input';
import Button from './components/Button';
import { useState } from "react";

const App = () => {

  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNUmber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleOnClear = () => {
    setCurrentNumber('')
    setFirstNumber('')
    setOperation('')
  }

  const handleAddNUmber = (number) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`)
  }

  const handleSumNumbers = () => {
    if (firstNUmber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('+');
    } else {
      const sum = Number(firstNUmber) + Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('');
      setFirstNumber('0');
    }
  }

  const handleMinusNumbers = () => {
    if (firstNUmber === '0') {
      setFirstNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('-');
    } else {
      const sum = Number(firstNUmber) - Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('');
      setFirstNumber('0');
    }
  }

  const handleEquals = () => {
    if (firstNUmber !== '0' && operation !== '') {
      switch(operation){
        case '+':
          handleSumNumbers();
          break;
        case '-':
          handleMinusNumbers();
          break;
        default: break;
      }
    }
  }

  return (
    <Container className="App">
      <Content>
        
        <Input value={currentNumber}/>
        <Row>
          <Button label="+" onClick={handleSumNumbers}/>
          <Button label="-" onClick={handleMinusNumbers}/>
          <Button label="C" onClick={handleOnClear}/>
          <Button label="/" onClick={() => handleAddNUmber('/')}/>
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNUmber('1')}/>
          <Button label="2" onClick={() => handleAddNUmber('2')}/>
          <Button label="3" onClick={() => handleAddNUmber('3')}/>
          <Button label="4" onClick={() => handleAddNUmber('4')}/>
        </Row>
        <Row>
          <Button label="5" onClick={() => handleAddNUmber('5')}/>
          <Button label="6" onClick={() => handleAddNUmber('6')}/>
          <Button label="7" onClick={() => handleAddNUmber('7')}/>
          <Button label="8" onClick={() => handleAddNUmber('8')}/>
        </Row>
        <Row>
          <Button label="9" onClick={() => handleAddNUmber('9')}/>
          <Button label="0" onClick={() => handleAddNUmber('0')}/>
          <Button label="*" onClick={() => handleAddNUmber('*')}/>
          <Button label="=" onClick={handleEquals}/>
        </Row>
        
      </Content>
    </Container>
  );
}

export default App;
