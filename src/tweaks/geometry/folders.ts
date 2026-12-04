import { type GUI } from 'lil-gui';

import type * as geometry from '../../geometry';

export type GeometryFolders = Record<geometry.SupportedGeometry, GUI>;

export const onlyExpandForCurrentGeometry = (
  currentGeometry: geometry.SupportedGeometry,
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
