function HomeButton({name, onClick, disabled}){
    return (
        <>
            <button onClick={onClick} className="homeButton" disabled={disabled}>{name}</button>
        </>
    )
}

export default HomeButton