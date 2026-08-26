const services = [
  {
    name: "API",
    status: "healthy",
    cpu: 42,
    memory: 68,
  },
  {
    name: "Worker",
    status: "warning",
    cpu: 78,
    memory: 81,
  },
  {
    name: "Database",
    status: "critical",
    cpu: 94,
    memory: 89,
  },
];

function renderServices() {
  const container = document.querySelector("#services");

  container.innerHTML = services.map(
    (service) => `
    <div>
      <strong>${service.name}</strong>
      <span>${service.status}</span>
      <span>CPU: ${service.cpu}</span>
      <span>${service.memory}</span>
    </div>`
  )
  .join("");
}

//TODO: GET Healthy Services
function getHealthyServices() {
  const container = document.querySelector
}
renderServices();