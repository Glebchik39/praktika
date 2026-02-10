import logo from './logo.svg';
import './App.css';
import { Group, Card, Group2 } from './components/Card/Card';
import { Container } from './components/FIO/FIO';

function App() {
  return (
    <div className="App">
      <center><h1>Мои любимые фильмы</h1></center>
      <center><b>На самом деле нету прям любимых фильмов, но выделю пару для меня топовых</b></center>
        <Group/>
        <br></br>
      <center><h2>Обо мне</h2></center>
      <b>Люблю играть в игры, изучать программирование мне понравилось это потужно. Люблю шутить, смеяться, веселиться и тд. Спорт смотрю и тренируюсь а так на это все.</b>
      <Container/>
      <br></br>
      <center><h1>Мои любимые животные</h1></center>
      <b>Мои любимые животные</b>
      <Group2/>

    </div>
  );
}


export default App;
