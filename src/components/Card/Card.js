import styles from './Card.module.css';

export function Card (props)  {
  return <div className={styles.Card}>
    <img src={props.img}/>
    <b>{props.text}</b>
    <p>{props.content}</p>
  </div>
}





export function Group(props)
{
  return <div className={styles.container}>
    <Card img="brat.jpg" text="Брат 1" content="Боевик классный про Русского в Санкте-Петербурге. Для меня это прям классика"/>
    <Card img="brat2.jpg" text="Брат 2"  content="Боевик классный про Русского в Америке. Для меня это прям классика"/>
    <Card img="nebesa.jpg" text="Царство Небесное"  content="Боевик классный про историю крестоносцев против мусудбманей и битва за Иерусалим. Для меня это прям классика"/>
  </div>
}


export function Group2(props)
{
  return <div className={styles.container}>
    <Card img="хомяк.jpg" text="Хомяк" content="прикольный смешной хомяк"/>
    <Card img="волк.jpg" text="Волк"  content="Волк брутальный сильный хищник"/>
    <Card img="манугст.jpg" text="Мангуст"  content="Зверь потужный змей кушает. Спасибо ему"/>
  </div>
}




