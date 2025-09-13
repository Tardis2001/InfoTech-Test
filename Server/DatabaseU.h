//---------------------------------------------------------------------------
#pragma once

#ifndef DatabaseUH
#define DatabaseUH
#include <FireDAC.Comp.Client.hpp>
#include <FireDAC.Phys.SQLite.hpp>
#include <FireDAC.Phys.SQLiteDef.hpp>
#include <FireDAC.Phys.SQLiteWrapper.hpp>
#include <FireDAC.Stan.Intf.hpp>
#include <FireDAC.Phys.hpp>
#include <FireDAC.Stan.Def.hpp>
#include <FireDAC.Comp.Client.hpp>
#include <FireDAC.DApt.hpp>
#include <FireDAC.Stan.Option.hpp>
#include <FireDAC.Stan.Param.hpp>
#include <FireDAC.Phys.SQLiteWrapper.Stat.hpp>
#include <FireDAC.Phys.SQLiteWrapper.Stat.hpp>
#include <System.Classes.hpp>
#include <System.SysUtils.hpp>
#include <System.IOUtils.hpp>
//---------------------------------------------------------------------------

class TDatabase
{
private:
    static TFDConnection *FDConnection;
public:
	static void InitCon();
	static TFDConnection* GetCon();
	static void CloseCon();
};
#endif

