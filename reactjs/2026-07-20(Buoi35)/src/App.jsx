import styles from './App.module.css'

function App() {

  const name = 'f8'
  const slogan = 'nothing imposible'
  const pic = "https://picsum.photos/200"
  const employee = ['Tran Xuan Bang', 'Hoang Ank', 'Dang Ngoc Son']


  return (
    <>
      <h1 className={styles.title} style={{ color: "red" }}>{name} hello ae</h1>
      <p>{slogan}</p>
      <img src={pic} alt="logo" />
      {/* Hiển thị danh sách employee ở đây */}
      <h2>Danh sách nhân viên:</h2>
      <ul>
        {employee.map((e, index) => (
          <li key={index}>{e}</li>
        ))}
      </ul>

    </>
  )
}

export default App
