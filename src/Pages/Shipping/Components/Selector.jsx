import React, { useEffect, useState } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpDown } from "@fortawesome/free-solid-svg-icons";
import data from "./citys";

const Selector = ({ setSelectedCityInfo }) => {
  const [selectedPerson, setSelectedPerson] = useState(data[7]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (selectedPerson) {
      setSelectedCityInfo(selectedPerson);
    }
  }, [selectedPerson]);

  const filteredPeople =
    query === ""
      ? data
      : data.filter((person) => {
          return person["name"].toLowerCase().includes(query.toLowerCase());
        });

  return (
    <Combobox
      value={selectedPerson}
      onChange={setSelectedPerson}
      onClose={() => setQuery("")}
    >
      <div className="relative mt-2">
        <ComboboxInput
          aria-label="Assignee"
          displayValue={(person) => (person ? person["name"] : "")}
          onChange={(event) => setQuery(event.target.value)}
          // className="relative w-full cursor-pointer rounded-md bg-white py-1.5 pl-3 pr-10 text-left text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6 "
          className="py-1 h-10 px-2 border border-gray-400 rounded-md hover:border-gray-700 focus:border-gray-700 bg-gray-100    w-full placeholder:text-md placeholder:text-slate-500 "
        />
        <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2 cursor-pointer">
          <FontAwesomeIcon icon={faUpDown} className="h-5 w-5  text-gray-400" />
        </span>
        <ComboboxOptions className="absolute  z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
          {filteredPeople?.map((person) => (
            <ComboboxOption
              key={person["name"] ? person["name"] : ""}
              value={person}
              className={`relative  select-none py-2 pl-3 pr-9 text-gray-900 data-[focus]:bg-gray-700 data-[focus]:text-white
                hover:cursor-pointer`}
            >
              {({ selected, active }) => (
                <>
                  <div className="flex items-center">
                    <span
                      className={`ml-3 block truncate ${
                        selected ? "font-semibold" : "font-normal"
                      }`}
                    >
                      {person["name"]}
                    </span>
                  </div>
                  {selected ? (
                    <span
                      className={`absolute inset-y-0 right-0 flex items-center pr-4 ${
                        active ? "text-white" : "text-indigo-600"
                      }`}
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  ) : null}
                </>
              )}
            </ComboboxOption>
          ))}
        </ComboboxOptions>
      </div>
    </Combobox>
  );
};

export default Selector;
