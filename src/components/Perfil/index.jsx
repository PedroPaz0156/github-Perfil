import styles from './Perfil.module.css'

export default (props) => {
    const {nomeUsuario} = props
// const Perfil = () => { 
// const usuario = { 
//     nome: 'Pedro Paz',
//     avatar: 'https://github.com/PedroPaz0156.png'
// } 

    return (
        <header className={styles.header}>
            <img className={styles.avatar} src={`https://github.com/${nomeUsuario}.png`} />
            <h1 className={styles.name}>{nomeUsuario}</h1>
        </header>
    )
} 

// export default Perfil;