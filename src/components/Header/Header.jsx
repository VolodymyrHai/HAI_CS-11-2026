import './Header.css'

function Header ({onOpen}) {
    return (
        <div className='bg_grey'>
            <div className='my_timers'>
                My Timers
            </div>
            <button className='add_timer' onClick={onOpen}>
                + Add Timer
            </button>
        </div>
    )
}

export default Header