import styles from './FIO.module.css';

export function FIO (props)  {
   return <div className={styles.FIO}>
    <img className={styles.img2} src={props.img}/>
    <strong>{props.name}</strong>
    <strong>{props.tel}</strong>
    <strong>{props.email}</strong>
  </div>
}

// export function Card (props)  {
//   return <div className={styles.Card}>
//     <img src={props.img}/>
//     <b>{props.text}</b>
//     <p>{props.content}</p>
//   </div>
// }


export function Container (props)
{
  return <div className={styles.Container2}>
    <FIO img = "123.jpg" name = "Глеб" tel = "+380123456"  email = "gleb@gmail.com"/>
  </div>
}

export default FIO;
