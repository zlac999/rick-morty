import { Link, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import styles from "./CharacterDetails.module.css";

function CharacterDetails() {
  const { id } = useParams();

  const { data, isLoading, isError } = useFetch(
    `https://rickandmortyapi.com/api/character/${id}`,
  );

  if (isLoading) return <p className={styles.state}>Učitavam lika...</p>;
  if (isError) return <p className={styles.state}>Dogodila se greška...</p>;

  return (
    <div className={styles.page}>
      <Link className={styles.back} to="/">
        ← Nazad na listu
      </Link>

      <div className={styles.card}>
        <img className={styles.image} src={data.image} alt={data.name} />

        <div className={styles.content}>
          <h2 className={styles.name}>{data.name}</h2>

          <p className={styles.row}>
            <strong>Species:</strong> {data.species}
          </p>
          <p className={styles.row}>
            <strong>Gender:</strong> {data.gender}
          </p>
          <p className={styles.row}>
            <strong>Origin:</strong> {data.origin?.name}
          </p>
          <p className={styles.row}>
            <strong>Location:</strong> {data.location?.name}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CharacterDetails;
