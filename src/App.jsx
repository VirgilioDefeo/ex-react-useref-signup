import { useMemo, useRef, useState } from "react"
import "./App.css";


function App() {
const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\\,.<>?/`~";

  const [description, setDescription] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")


  const specializationRef = useRef()
  const expirienceRef = useRef()
  const fullNameRef = useRef()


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
    const fullName = fullNameRef.current.value
    const expirience = expirienceRef.current.value
    const specialization = specializationRef.current.value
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
        ref={fullNameRef}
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
          <select ref={specializationRef}
          >
           
            <option value="">Seleziona Specializzazione</option>
            <option value="Full Stack">Full Stack</option>
            <option value="Front End">Front End</option>
            <option value="Back End">Back End</option>

          </select>

          <label htmlFor="">Esperienza sul campo</label>
          <input type="number"
            ref={expirienceRef}
          />
         
<textarea
value={description}
onChange={(e) => setDescription(e.target.value)} 
/>
{description.trim() && (
  <p style={{color: isDescriptionValid ? "green" : "red"}}>
    {isDescriptionValid ? "Descrizione valida" : "deve avere almeno 100 caratteri"}
  </p>
)}

<button type="submit">Invia</button>   
        </form>
      </div>     
    </>
  )
}

export default App
