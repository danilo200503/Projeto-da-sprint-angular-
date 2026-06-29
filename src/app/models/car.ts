export type VeiculoAPI = {
  id: number;
  vehicle: string;
  volumetotal: number;
  connected: number;
  softwareUpdates: number;
  vin: string;
  img: string;
}

export type VeiculosResponse = {
  vehicles: VeiculoAPI[];
}

export type Veiculo = {
  id: number;
  vehicle: string;
  volumeTotal: number;
  connected: number;
  softwareUpdates: number;
  vin: string;
  img: string;
}

export type VinInfosAPI = {
  id: number;
  odometro: number;
  nivelCombustivel: number;
  status: string;
  lat: number;
  long: number;
}

export type VinInfos = {
  vin: string;
  odometro: number;
  nivelCombustivel: number;
  status: string;
  lat: number;
  long: number;
}
