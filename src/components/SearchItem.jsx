
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { items } from './Data';
import Product from './Product';

const SearchItem = ({cart,setCart}) => {
  const { term } = useParams();
  const [filterData, setFilterData] = useState([]);

  useEffect(() => {
    const filtered = items.filter((p) =>
      p.title.toLowerCase().includes(term.toLowerCase())
    );
    setFilterData(filtered);
  }, [term]);

  return <Product items={filterData} cart={cart} setCart={setCart} />;
};

export default SearchItem;

