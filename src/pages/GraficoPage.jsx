import React from "react";
import { Chart } from "react-google-charts";

const GraficoPage = () => {
  const barData = [
    ["Ano", "Vendas"],
    ["2019", 1000],
    ["2020", 1170],
    ["2021", 660],
    ["2022", 1030],
  ];

  const lineData = [
    ["Mês", "Lucro"],
    ["Jan", 400],
    ["Fev", 460],
    ["Mar", 1120],
    ["Abr", 540],
  ];

  const pieData = [
    ["Categoria", "Quantidade"],
    ["Tecnologia", 11],
    ["Alimentos", 2],
    ["Transporte", 2],
    ["Lazer", 7],
  ];

  return (
    <div className="container mx-auto p-6">
      <Chart chartType="BarChart" data={barData} width="100%" height="400px" />
      <Chart chartType="LineChart" data={lineData} width="100%" height="400px" />
      <Chart chartType="PieChart" data={pieData} width="100%" height="400px" />
    </div>
  );
};

export default GraficoPage;
