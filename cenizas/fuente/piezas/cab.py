import bpy,math,random,sys,os,json,time
import numpy as np
from mathutils import Vector,Matrix,noise
U=random.uniform
Vx=[];F=[];FC=[];FI=[];FT=[]; grp=[0]; TAG=[0]; P={}; WIN=[]; CAJ=[]; CIR=[]; LOCK=[]; LUZ=[]; NIF=[]
def limpia():
    for q in(Vx,F,FC,FI,FT,WIN,CAJ,CIR,LOCK,LUZ,NIF): q.clear()
    P.clear(); grp[0]=0; TAG[0]=0
def newgrp(): grp[0]+=1
STONE=(.22,.23,.225);STONE2=(.29,.28,.26);PAVE=(.205,.21,.20);WOOD=(.24,.125,.06);DWOOD=(.13,.07,.04);PLK=(.30,.17,.085);PLAST=(.52,.43,.31);SLATE=(.085,.105,.155);IRON=(.07,.075,.09);STEEL=(.42,.45,.5)
ORO=(.55,.38,.12);HUESO=(.50,.46,.37);S3=(.20,.21,.22);S4=(.14,.15,.165);CARB=(.05,.045,.045);GT=(.6,.62,.64);ZA=0.0
POT=[(.55,.08,.06),(.08,.22,.55),(.10,.45,.16),(.45,.12,.50)]
wx=lambda u:u; wy=lambda f:f
def caja_(*a): pass
def inroad(x,y): return True
def fur(x0,x1,y0,y1): CAJ.append(tuple(round(q,2) for q in(x0,x1,y0,y1)))
def cir(x,y,r): CIR.append((round(x,2),round(y,2),round(r,2)))
