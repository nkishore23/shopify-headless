
import Logo from './Logo';

import Menu from './Mainmenu';

export default function Header() {

    return (
        <header className="header bg-white shadow-md p-4">
            <div className='container'>
                <Logo />
                <Menu />
            </div>
        </header>
    )
}