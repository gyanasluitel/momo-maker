interface MomoProps {
    name: string;
    description: string;
}

const Momo = (props: MomoProps) => {
    const { name, description } = props;

    return (
        <div>
            <h1>Delicious {name} momo!</h1>
            <p>{description}</p>
        </div>
    )
}

export default Momo;