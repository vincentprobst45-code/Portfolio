
import { useRef } from "react";

import "./contactme.scss"

function ContactMe(){

    const buttonRef = useRef()
    const nameRef = useRef()
    const subjectRef = useRef()
    const textAreaRef = useRef()


    async function sendEmail() {

        const nom = nameRef.current.value
        const sujet = subjectRef.current.value
        const contenu = textAreaRef.current.value

        console.log(nom)
        console.log(sujet)
        console.log(contenu)

        const response = await fetch('http://localhost:3010/api/mail',  {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name : nom,
                subject : sujet,
                content : contenu
            })
        });
        console.log(response)
        console.log(response.status)


    //   var link = document.getElementById('send_email');
    //   var name = document.getElementById('fullName').value;
    //   var subject = document.getElementById('subject').value;
    //   var message = "Hello my name is " + name + " -- " + document.getElementById('comment').value;
    //   var email = "vincent.probst@outlook.com";
    //   var href = "mailto:" + email + "?subject=" + subject + "&body=" + message;
    //   console.log(href);
    //   link.setAttribute("href", href);
    }



    return(
        <div className="contactme-container">
            <div className="contactme-form-container">
              <label htmlFor="name">Nom : </label>
              <input name="name" ref={nameRef} type="text" />
              <label htmlFor="subject"> Sujet : </label>
              <input name="subject" ref={subjectRef} type="text" />
              <label htmlFor="text">Texte : </label>
              <textarea name="text" ref={textAreaRef} className="contactme-textarea"></textarea>
            </div>
            <button ref={buttonRef} onClick={sendEmail} className="contactme-button">Envoyer le mail</button>
        </div>)
}
export default ContactMe