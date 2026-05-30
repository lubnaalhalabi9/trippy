import ContactForm from "../components/ContactForm/ContactForm"
import type { FormField } from "../interfaces"

const signupFields: FormField[] = [
  { name: "username", placeholder: "Username", type: "text"  },
  { name: "email",    placeholder: "Email",    type: "email" },
  { name: "password", placeholder: "Password", type: "text"  },
]

const Signup = () => {
  return (
    <div style={{ paddingTop: "150px" }}>
      <ContactForm
        title="Create an Account"
        fields={signupFields}
        btnLabel="Sign Up"
      />
    </div>
  )
}

export default Signup
