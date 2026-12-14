import ServiceDetail, { serviceMetadata } from "../ServiceDetail";
import { getService } from "../service-data";

const service = getService("hausmeisterservice");

export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServiceDetail service={service} />;
}
