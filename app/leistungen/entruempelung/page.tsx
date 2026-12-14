import ServiceDetail, { serviceMetadata } from "../ServiceDetail";
import { getService } from "../service-data";

const service = getService("entruempelung");

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceDetail service={service} />;
}
