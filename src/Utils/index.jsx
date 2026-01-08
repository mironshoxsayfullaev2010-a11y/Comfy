const productionUrl = "https://strapi-store-server.onrender.com/api";

export const fetchData = async (urlParam) => {
  const res = await fetch(`${productionUrl}/${urlParam}`);
  return res.json();
};