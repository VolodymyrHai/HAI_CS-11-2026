import './TimerList.css'
import Timer from '../Timer/Timer.jsx'

function TimerList ({timers, onToggle, onReset, onDelete, onEdit}) {
    return (
        <div className='timer_list'>
            {timers.map(timer => <Timer key={timer.id} timer={timer} onToggle={onToggle} onReset={onReset} onDelete={onDelete} onEdit={onEdit}/>)}
        </div>
    )
}

export default TimerList