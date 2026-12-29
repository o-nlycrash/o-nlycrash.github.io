# crudo nuevo -> g16/out/m/*2 (nombres nuevos: quien tenga lo viejo guardado no lo mezcla)
import numpy as np,cv2,shutil; W='/tmp/w/'; O='/home/claude/demo/g16/out/m/'; q=lambda n,h:np.fromfile(W+n+'.bin',np.uint8).reshape(h,2048)
cv2.imwrite(O+'mundo3.png',np.dstack([q('fl2',2048),q('reg2',2048),q('ter2',2048)]),[cv2.IMWRITE_PNG_COMPRESSION,9]); cv2.imwrite(O+'abajo3.png',q('b',1024),[cv2.IMWRITE_PNG_COMPRESSION,9]); shutil.copy(W+'g2.json',O+'mundo3.json')
