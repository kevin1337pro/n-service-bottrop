import ServiceDetail, { serviceMetadata } from "../ServiceDetail";
import { getService } from "../service-data";

const service = getService("gartenpflege");

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceDetail service={service} />;
}
