import type { ContactFormProps } from "../../interfaces"
import "./ContactForm.css"

const ContactForm = ({ title, fields, btnLabel }: ContactFormProps) => {
  return (
    <div className="contact-wrapper">
      <form className="contact-form">
        <h2>{title}</h2>
        {fields.map((field, index) =>
          field.type === "textarea" ? (
            <textarea key={index} name={field.name} placeholder={field.placeholder} rows={5} />
          ) : (
            <input key={index} type={field.type} name={field.name} placeholder={field.placeholder} />
          )
        )}
        <button type="submit">{btnLabel}</button>
      </form>
    </div>
  )
}

export default ContactForm
