const Home=({setLogin})=> {
    const heandleLogout=()=>{
        setLogin(false);
    }
    return (
        <>
    <h1>Home page</h1>
    <h2>Welcome to Home page</h2>
    <button onClick={()=>setLogin(false)}>Logout</button>
    </>
    )
}
export default Home;