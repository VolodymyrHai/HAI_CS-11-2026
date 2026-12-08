import './ProgressBar.css'

function ProgressBar ({duration, remaining}) {

    const progress = ((duration - remaining) / duration) * 100

    return (
        <div className='progress_bar'>
            <div className='progress_fill' style={{width: `${progress}%`}}>

            </div>
        </div>
    )
}

export default ProgressBar