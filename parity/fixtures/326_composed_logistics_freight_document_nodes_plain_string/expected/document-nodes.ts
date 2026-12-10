export const CarrierBadgeFrag = `
    fragment CarrierBadge on Carrier {
  scac
  name
}
    `;
export const ShipmentDetailFrag = `
    fragment ShipmentDetail on Shipment {
  trackingId
  mode
  estimatedDutyUsd
  carrier {
    ...CarrierBadge
  }
}
    fragment CarrierBadge on Carrier {
  scac
  name
}`;
export const InspectShipmentGql = `
    query InspectShipment($id: ID!) {
  shipment(trackingId: $id) {
    ...ShipmentDetail
  }
}
    fragment CarrierBadge on Carrier {
  scac
  name
}
fragment ShipmentDetail on Shipment {
  trackingId
  mode
  estimatedDutyUsd
  carrier {
    ...CarrierBadge
  }
}`;