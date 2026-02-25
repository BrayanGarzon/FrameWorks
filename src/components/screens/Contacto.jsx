export default function Contacto() {
    return(
        <section style={{padding: '2rem'}}>
            <h1>Contacto</h1>
            <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                <input type="text" placeholder="Nombre"/>
                <input type="email" placeholder="Correo"/>
                <textarea placeholder="Mensaje"></textarea>
                <button type="submit">Enviar</button>
            </form>
        </section>
        // npm install react-router-dom
    );
}