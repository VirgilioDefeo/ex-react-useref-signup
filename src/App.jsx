import { useMemo, useState } from "react"
import "./App.css";


function App() {
const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\\,.<>?/`~";

  const [fullName, setFullName] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [specialization, setSpecialization] = useState("")
  const [expirience, setExpricience] = useState("")
  const [description, setDescription] = useState("")

const isUserNameValid = useMemo(() => {
  const charsValid = username.split("").every(char => letters.includes(char.toLocaleLowerCase()) || numbers.includes(char))
  return charsValid && username.length >= 6;
}, [username])

const isPasswordValid = useMemo(() => {
return(
  password.length >= 8 &&
  password.split("").some(char => letters.includes(char)) &&
  password.split("").some(char => numbers.includes(char)) &&
  password.split("").some(char => symbols.includes(char))
)
}, [password])

const isDescriptionValid = useMemo(() => {
  return description.trim().length >=100 && description.trim().length < 1000
}, [description])

  const handleSubmit = (e => {
    e.preventDefault()
    if(
!fullName.trim() ||
!username.trim() ||
!password.trim() ||
!specialization.trim() ||
!expirience.trim() ||
!expirience <= 0 ||
!description.trim() ||
!isUserNameValid ||
!isPasswordValid ||
!isDescriptionValid 

    ){
      alert("Errore!! Compilare tutti i campi richiesti")
      return
    }
    console.log("submit effettuato",
      {
        fullName, username, password, specialization, expirience, description
      }
    );
    
  })



  return (
    <>
      <div>
        <h1>Web Develooper Form</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="">Nome completo</label>
          <input type="text"
            placeholder="Inserisci nome e cognome"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <label htmlFor="">Username</label>
          <input type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {username.trim() && (
            <p style={{color: isUserNameValid ? "green" : "red"}}>
              {isUserNameValid ? "Username valido" : "deve avere almeno 6 caratteri alfanumerici"}
            </p>
          )}
          <label htmlFor="">Password</label>
          <input type="text"
          name="password"
            placeholder="inserisci password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {password.trim() && (
            <p style={{color: isPasswordValid ? "green" : "red"}}>
              {isPasswordValid ? "password valida" : "password non valida"}
            </p>
          )}
          <label htmlFor=""><p>Seleziona Specializzazione</p></label>
          <select value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          >
            {specialization.trim() &&  (
              <p style={{color: isDescriptionValid ? "green" : "red"}}>
                {isDescriptionValid ? "Descrizione effettuata" : `Deve avere tra 100 e 1000 caratteri ${description.trim().length}`}
              </p>
            )}
            <option value="">Seleziona Specializzazione</option>
            <option value="Full Stack">Full Stack</option>
            <option value="Front End">Front End</option>
            <option value="Back End">Back End</option>

          </select>

          <label htmlFor="">Esperienza sul campo</label>
          <input type="number"
            value={expirience}
            onChange={(e) => setExpricience(e.target.value)}
          />
          {expirience.trim() && (
            <p style={{color: is}}></p>
          )}
<textarea
value={description}
onChange={(e) => setDescription(e.target.value)}
/>
<button type="submit">Invia</button>   
        </form>

     
   
      </div>     
    </>
  )
}

export default App
