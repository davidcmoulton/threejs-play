import { type GUI } from 'lil-gui';

import { type SupportedGeometry } from '../../geometry';

export type GeometryFolders = Record<SupportedGeometry, GUI>;

export const onlyExpandForCurrentGeometry = (
  currentGeometry: SupportedGeometry,
  geometryFolders: GeometryFolders,
) => {
  Object.entries(geometryFolders).forEach(([geometry, folder]) => {
    if (geometry === currentGeometry) {
      folder.show();
    } else {
      folder.hide();
    }
  });
};
