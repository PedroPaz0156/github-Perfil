import { useState, useEffect } from "react";

const Formulario = () => { 

    const [materiaA, setMateriaA] = useState(0); //O useState é uma função que irá retornar o valor de uma variável juntamente com uma função para altera-la
    const [materiaB, setMateriaB] = useState(0); 
    const [materiaC, setMateriaC] = useState(0); 
    const [nome, setNome] = useState('');

    useEffect(() => { //O useEffect não é implementado em uma variável, ele é uma função própria 
        console.log("o estado nome mudou");
    }, [nome]) //Este Array define ao que o useEffect responde, quando ele permanece vazio ele responde apenas para quando a página for iniciada.

    useEffect(() => { 
        console.log("Materia A mudou para: " + materiaA)
    }, [materiaA]);

    useEffect(() => { 
        console.log("O componente foi montado");

        return () => { 
            console.log("O componente foi finalizado");
        }
    },[]);

    const alteraNome = (evento) => { 
        return setNome(evento.target.value);
    }

    const renderizaResultado = () => { 
        const soma = materiaA + materiaB + materiaC;
        const media = soma/3;

        if (media >= 7) { 
            return ( 
                <p>Olá {nome}, você foi aprovado</p>
            )
        } else { 
            return ( 
                <p>Olá {nome}, você foi reprovado</p>
            )
        }
    }
//Lembrar que o React é case sensitive, então palavras chaves como onChange e onClick precisam ter a letra maiuscula
    return ( 
        <form>
            <input type="text" placeholder="Seu nome" onChange={alteraNome} />
            <input type="number" placeholder="Nota máteria A" onChange={evento => setMateriaA(parseInt(evento.target.value))}/> 
            <input type="number" placeholder="Nota máteria B" onChange={evento => setMateriaB(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota máteria C" onChange={evento => setMateriaC(parseInt(evento.target.value))}/>
            {renderizaResultado()}
        </form>
    ) 
}

export default Formulario;