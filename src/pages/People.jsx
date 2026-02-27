import { useState, useMemo, useEffect } from "react";
import Layout from "../components/layout/Layout";
import SearchBar from "../components/common/SearchBar";
import PeopleGrid from "../components/people/PeopleGrid";
import ActionBar from "../components/people/ActionBar";
import Pagination from "../components/people/Pagination";
import people from "../data/peopleData";

const People = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(12);

  // 🔎 Filter
  const filteredPeople = useMemo(() => {
    return people.filter((person) => {
      const name = person.name?.toLowerCase() || "";
      const empNumber = String(person.employeeNumber ?? "");

      return (
        name.includes(searchTerm.toLowerCase()) ||
        empNumber.includes(searchTerm)
      );
    });
  }, [searchTerm]);

  // 👉 IMPORTANT: search change hone par page reset
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, rowsPerPage]);

  // 📄 Pagination
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentPeople = filteredPeople.slice(indexOfFirst, indexOfLast);

  return (
    <Layout>
      <div className="flex justify-between items-center ">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <ActionBar />
      </div>

      <PeopleGrid people={currentPeople} />

      <Pagination
        currentPage={currentPage}
        totalItems={filteredPeople.length}
        rowsPerPage={rowsPerPage}
        setRowsPerPage={setRowsPerPage}
        setCurrentPage={setCurrentPage}
      />
    </Layout>
  );
};

export default People;