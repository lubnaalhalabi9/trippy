import ContactForm from "../components/ContactForm/ContactForm"
import Hero from "../components/Hero/Hero"
import type { FormField } from "../interfaces"

import contactBg from "../assets/images/contactBg.jpg"

const contactFields: FormField[] = [
  { name: "name",    placeholder: "Name",    type: "text"     },
  { name: "email",   placeholder: "Email",   type: "email"    },
  { name: "subject", placeholder: "Subject", type: "text"     },
  { name: "message", placeholder: "Message", type: "textarea" },
]

const Contact = () => {
  return (
    <>
      <Hero
        background={contactBg}
        title="Contact"
        className="hero-small"
      />
      <ContactForm
        title="Send a message to us!"
        fields={contactFields}
        btnLabel="Send Message"
      />
    </>
  )
}

export default Contact