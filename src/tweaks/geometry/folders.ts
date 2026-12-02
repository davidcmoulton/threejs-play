import { GUI } from 'lil-gui';
import { SupportedGeometry } from '../../geometry';

export const onlyExpandForCurrentGeometry = (
  currentGeometry: SupportedGeometry,
  geometriesFolder: GUI,
) => {
  const geometryNameLowerCase = currentGeometry.toLowerCase();

  geometriesFolder.folders.forEach((folder) => {
    if (folder._title.toLowerCase().includes(geometryNameLowerCase)) {
      folder.open();
    } else {
      folder.close();
    }
  });
};
