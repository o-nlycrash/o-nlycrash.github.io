cd /home/claude/cs; python3 geo.py; T=/mnt/user-data/outputs/u/T; CSC=$(ls /usr/lib/dotnet/sdk/*/Roslyn/bincore/csc.dll); REF=$(ls -d /usr/lib/dotnet/packs/Microsoft.NETCore.App.Ref/*/ref/net8.0)
dotnet $CSC -nologo -t:exe -nowarn:CS0649,CS0169,CS0414,CS0067,CS0219,CS0162 -langversion:latest -define:UNITY_EDITOR -out:g.dll $(for f in $REF/*.dll; do echo -r:$f; done) U.cs G.cs $T/TnJuego.cs $T/TnUI.cs | cut -c1-240 | head -30
DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1 dotnet g.dll
