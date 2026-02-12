import { useMemo, useState } from "react";
import useFetch from "../../hooks/useFetch";
import CharacterCard from "../../components/CharacterCard";
import styles from "./CharacterList.module.css";

function CharacterList() {
  const { data, isLoading, isError } = useFetch(
    "https://rickandmortyapi.com/api/character",
  );

  const characters = useMemo(() => data?.results ?? [], [data]);

  if (isLoading) return <p className={styles.state}>Učitavam karaktere...</p>;
  if (isError) return <p className={styles.state}>Dogodila se greška...</p>;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Rick & Morty Characters</h1>
        <p className={styles.subtitle}>Klikni na lika za detalje</p>
      </header>

      <div className={styles.grid}>
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}

export default CharacterList;
