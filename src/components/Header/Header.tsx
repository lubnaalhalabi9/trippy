import type { ReactNode } from "react"

const Header = ({children} : {children : ReactNode}) => {
  return (
    <header>
      {children}
    </header>
  )
}

export default Header
