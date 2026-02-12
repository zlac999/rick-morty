import { Link } from "react-router-dom";
import styles from "./CharacterCard.module.css";

function CharacterCard({ character }) {
  return (
    <Link to={`/character/${character.id}`} className={styles.card}>
      <img
        className={styles.image}
        src={character.image}
        alt={character.name}
      />

      <div className={styles.content}>
        <h3 className={styles.name}>{character.name}</h3>
        <p className={styles.meta}>Species: {character.species}</p>
        <p className={styles.meta}>Gender: {character.gender}</p>
        <p className={styles.meta}>Location: {character.location?.name}</p>
      </div>
    </Link>
  );
}

export default CharacterCard;
