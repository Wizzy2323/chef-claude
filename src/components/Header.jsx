import chefLogo from "./chef-claude-img.png"
export default function Header(){
    return(
    <header className="header">
    <img className="header-logo" src={chefLogo} alt="chef claude logo" />
    <h1>Chef Claude</h1>
    </header>
   )
}