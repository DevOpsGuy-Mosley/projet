import { Status } from "&app/@shares";

export const customerStatus:{label:string, value:string}[] = [
    { label: 'interestd', value: Status.INTERESTED},
    { label: 'waiting', value: Status.WAINTING},
    { label: 'reflectg', value: Status.REFLECTING},
    { label: 'abanded', value: Status.ABANDONED},
    { label: 'notinterest', value: Status.NO_INTERESTED},
  ];